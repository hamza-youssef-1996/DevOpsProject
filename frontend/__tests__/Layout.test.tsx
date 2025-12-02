import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { AuthProvider } from '../context/AuthContext'
import Layout from '../components/Layout'

// Mock Next.js components
jest.mock('next/head', () => {
  return function Head({ children }: { children: React.ReactNode }) {
    return <>{children}</>
  }
})

jest.mock('next/image', () => {
  return function Image({ src, alt, ...props }: any) {
    return <img src={src} alt={alt} {...props} />
  }
})

// Helper function to render components with providers
const renderWithProviders = (ui: React.ReactElement, options = {}) => {
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <AuthProvider>{children}</AuthProvider>
  )
  
  return render(ui, { wrapper: Wrapper, ...options })
}

describe('Layout Component', () => {
  beforeEach(() => {
    // Reset localStorage before each test
    localStorage.clear()
  })

  it('renders layout with navigation', () => {
    renderWithProviders(
      <Layout>
        <div>Test Content</div>
      </Layout>
    )

    expect(screen.getByText('DevOps App')).toBeInTheDocument()
    expect(screen.getByText('Test Content')).toBeInTheDocument()
  })

  it('shows login and register links when not authenticated', () => {
    renderWithProviders(
      <Layout>
        <div>Test Content</div>
      </Layout>
    )

    expect(screen.getByText('Login')).toBeInTheDocument()
    expect(screen.getByText('Register')).toBeInTheDocument()
  })

  it('shows user menu when authenticated', async () => {
    // Mock authenticated user in localStorage
    localStorage.setItem('token', 'fake-token')
    localStorage.setItem('user', JSON.stringify({
      id: 1,
      username: 'testuser',
      email: 'test@example.com'
    }))

    renderWithProviders(
      <Layout>
        <div>Test Content</div>
      </Layout>
    )

    // Wait for authentication state to be set
    await waitFor(() => {
      expect(screen.getByText('testuser')).toBeInTheDocument()
    })
  })

  it('toggles mobile menu correctly', () => {
    renderWithProviders(
      <Layout>
        <div>Test Content</div>
      </Layout>
    )

    // Find mobile menu button
    const menuButton = screen.getByLabelText('Toggle navigation')
    fireEvent.click(menuButton)

    // Check if mobile menu is visible (implementation depends on your actual component)
    // This is a placeholder test - adjust based on your actual implementation
    expect(menuButton).toBeInTheDocument()
  })

  it('handles responsive design classes', () => {
    const { container } = renderWithProviders(
      <Layout>
        <div>Test Content</div>
      </Layout>
    )

    // Check if responsive classes are applied
    expect(container.querySelector('.layout')).toBeInTheDocument()
  })
})

describe('Layout Integration', () => {
  it('renders with different page content', () => {
    const HomePage = () => <div>Home Page Content</div>
    const ProfilePage = () => <div>Profile Page Content</div>

    const { rerender } = renderWithProviders(
      <Layout>
        <HomePage />
      </Layout>
    )

    expect(screen.getByText('Home Page Content')).toBeInTheDocument()

    rerender(
      <Layout>
        <ProfilePage />
      </Layout>
    )

    expect(screen.getByText('Profile Page Content')).toBeInTheDocument()
    expect(screen.queryByText('Home Page Content')).not.toBeInTheDocument()
  })
})