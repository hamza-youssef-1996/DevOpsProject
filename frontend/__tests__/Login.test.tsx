import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { AuthProvider } from '../context/AuthContext'
import Login from '../pages/login'

// Mock Next.js router
const mockPush = jest.fn()
jest.mock('next/router', () => ({
  useRouter() {
    return {
      push: mockPush,
      pathname: '/login',
    }
  },
}))

// Mock fetch for API calls
const mockFetch = jest.fn()
global.fetch = mockFetch

const renderWithAuth = (component: React.ReactElement) => {
  return render(<AuthProvider>{component}</AuthProvider>)
}

describe('Login Page', () => {
  beforeEach(() => {
    mockFetch.mockClear()
    mockPush.mockClear()
  })

  it('renders login form', () => {
    renderWithAuth(<Login />)

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
    expect(screen.getByText(/don't have an account/i)).toBeInTheDocument()
  })

  it('validates required fields', async () => {
    renderWithAuth(<Login />)

    const loginButton = screen.getByRole('button', { name: /login/i })
    fireEvent.click(loginButton)

    await waitFor(() => {
      expect(screen.getByText(/email is required/i)).toBeInTheDocument()
      expect(screen.getByText(/password is required/i)).toBeInTheDocument()
    })
  })

  it('validates email format', async () => {
    renderWithAuth(<Login />)

    const emailInput = screen.getByLabelText(/email/i)
    const loginButton = screen.getByRole('button', { name: /login/i })

    fireEvent.change(emailInput, { target: { value: 'invalid-email' } })
    fireEvent.click(loginButton)

    await waitFor(() => {
      expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument()
    })
  })

  it('handles successful login', async () => {
    const mockResponse = {
      success: true,
      data: {
        user: { id: 1, username: 'testuser', email: 'test@example.com' },
        token: 'login-token',
      },
    }

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    })

    renderWithAuth(<Login />)

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/password/i)
    const loginButton = screen.getByRole('button', { name: /login/i })

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'password123' } })
    fireEvent.click(loginButton)

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/profile')
    })

    expect(mockFetch).toHaveBeenCalledWith('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@example.com', password: 'password123' }),
    })
  })

  it('handles login failure', async () => {
    const mockResponse = {
      success: false,
      message: 'Invalid credentials',
    }

    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: async () => mockResponse,
    })

    renderWithAuth(<Login />)

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/password/i)
    const loginButton = screen.getByRole('button', { name: /login/i })

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'wrongpassword' } })
    fireEvent.click(loginButton)

    await waitFor(() => {
      expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument()
    })

    expect(mockPush).not.toHaveBeenCalled()
  })

  it('shows loading state during login', async () => {
    let resolvePromise: (value: any) => void
    const promise = new Promise(resolve => {
      resolvePromise = resolve
    })

    mockFetch.mockReturnValueOnce(promise)

    renderWithAuth(<Login />)

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/password/i)
    const loginButton = screen.getByRole('button', { name: /login/i })

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'password123' } })
    fireEvent.click(loginButton)

    expect(screen.getByText(/logging in/i)).toBeInTheDocument()
    expect(loginButton).toBeDisabled()

    await waitFor(() => {
      resolvePromise!({
        ok: true,
        json: async () => ({ success: true, data: { user: {}, token: 'token' } }),
      })
    })
  })

  it('handles network errors', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'))

    renderWithAuth(<Login />)

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/password/i)
    const loginButton = screen.getByRole('button', { name: /login/i })

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'password123' } })
    fireEvent.click(loginButton)

    await waitFor(() => {
      expect(screen.getByText(/something went wrong/i)).toBeInTheDocument()
    })
  })

  it('navigates to register page', () => {
    renderWithAuth(<Login />)

    const registerLink = screen.getByText(/register here/i)
    fireEvent.click(registerLink)

    expect(mockPush).toHaveBeenCalledWith('/register')
  })

  it('redirects authenticated users', () => {
    // Mock localStorage with existing auth
    localStorage.setItem('token', 'existing-token')
    localStorage.setItem(
      'user',
      JSON.stringify({ id: 1, username: 'testuser', email: 'test@example.com' })
    )

    renderWithAuth(<Login />)

    // Should redirect to profile or dashboard
    expect(mockPush).toHaveBeenCalledWith('/profile')
  })
})