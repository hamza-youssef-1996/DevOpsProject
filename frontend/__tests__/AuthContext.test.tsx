import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { AuthProvider, useAuth } from '../context/AuthContext'
import { act } from 'react-dom/test-utils'

// Mock fetch for API calls
const mockFetch = jest.fn()
global.fetch = mockFetch

// Test component that uses AuthContext
const TestComponent = () => {
  const { user, token, loading, login, register, logout } = useAuth()

  return (
    <div>
      <div data-testid="user">{user ? user.username : 'No user'}</div>
      <div data-testid="token">{token || 'No token'}</div>
      <div data-testid="loading">{loading ? 'Loading' : 'Not loading'}</div>
      <button onClick={() => login('test@example.com', 'password')}>
        Login
      </button>
      <button
        onClick={() =>
          register({
            username: 'testuser',
            email: 'test@example.com',
            password: 'password',
          })
        }
      >
        Register
      </button>
      <button onClick={logout}>Logout</button>
    </div>
  )
}

describe('AuthContext', () => {
  beforeEach(() => {
    localStorage.clear()
    mockFetch.mockClear()
  })

  it('provides initial auth state', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    expect(screen.getByTestId('user')).toHaveTextContent('No user')
    expect(screen.getByTestId('token')).toHaveTextContent('No token')
    expect(screen.getByTestId('loading')).toHaveTextContent('Not loading')
  })

  it('loads existing auth state from localStorage', () => {
    localStorage.setItem('token', 'existing-token')
    localStorage.setItem(
      'user',
      JSON.stringify({ id: 1, username: 'existinguser', email: 'existing@example.com' })
    )

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    expect(screen.getByTestId('user')).toHaveTextContent('existinguser')
    expect(screen.getByTestId('token')).toHaveTextContent('existing-token')
  })

  it('handles successful login', async () => {
    const mockResponse = {
      success: true,
      data: {
        user: { id: 1, username: 'testuser', email: 'test@example.com' },
        token: 'new-token',
      },
    }

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    })

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    await act(async () => {
      fireEvent.click(screen.getByText('Login'))
    })

    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('testuser')
      expect(screen.getByTestId('token')).toHaveTextContent('new-token')
    })

    expect(localStorage.getItem('token')).toBe('new-token')
    expect(JSON.parse(localStorage.getItem('user') || '{}')).toEqual(mockResponse.data.user)
  })

  it('handles failed login', async () => {
    const mockResponse = {
      success: false,
      message: 'Invalid credentials',
    }

    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: async () => mockResponse,
    })

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    await act(async () => {
      fireEvent.click(screen.getByText('Login'))
    })

    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('No user')
      expect(screen.getByTestId('token')).toHaveTextContent('No token')
    })

    expect(localStorage.getItem('token')).toBeNull()
  })

  it('handles successful registration', async () => {
    const mockResponse = {
      success: true,
      data: {
        user: { id: 1, username: 'testuser', email: 'test@example.com' },
        token: 'registration-token',
      },
    }

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    })

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    await act(async () => {
      fireEvent.click(screen.getByText('Register'))
    })

    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('testuser')
      expect(screen.getByTestId('token')).toHaveTextContent('registration-token')
    })

    expect(localStorage.getItem('token')).toBe('registration-token')
  })

  it('handles logout', async () => {
    // Set initial auth state
    localStorage.setItem('token', 'existing-token')
    localStorage.setItem(
      'user',
      JSON.stringify({ id: 1, username: 'testuser', email: 'test@example.com' })
    )

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    // Verify initial state
    expect(screen.getByTestId('user')).toHaveTextContent('testuser')
    expect(screen.getByTestId('token')).toHaveTextContent('existing-token')

    await act(async () => {
      fireEvent.click(screen.getByText('Logout'))
    })

    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('No user')
      expect(screen.getByTestId('token')).toHaveTextContent('No token')
    })

    expect(localStorage.getItem('token')).toBeNull()
    expect(localStorage.getItem('user')).toBeNull()
  })

  it('handles network errors gracefully', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'))

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    await act(async () => {
      fireEvent.click(screen.getByText('Login'))
    })

    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('No user')
      expect(screen.getByTestId('loading')).toHaveTextContent('Not loading')
    })
  })

  it('shows loading state during auth operations', async () => {
    let resolvePromise: (value: any) => void
    const promise = new Promise(resolve => {
      resolvePromise = resolve
    })

    mockFetch.mockReturnValueOnce(promise)

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    await act(async () => {
      fireEvent.click(screen.getByText('Login'))
    })

    expect(screen.getByTestId('loading')).toHaveTextContent('Loading')

    await act(async () => {
      resolvePromise({
        ok: true,
        json: async () => ({
          success: true,
          data: { user: { username: 'test' }, token: 'token' },
        }),
      })
    })

    await waitFor(() => {
      expect(screen.getByTestId('loading')).toHaveTextContent('Not loading')
    })
  })
})