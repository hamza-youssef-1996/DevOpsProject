import type { AppProps } from 'next/app';
import { ConfigProvider } from 'antd';
import { AuthProvider } from '@/utils/AuthContext';
import Layout from '@/components/Layout';
import ErrorBoundary from '@/components/ErrorBoundary';
import '@/styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ErrorBoundary>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#1890ff',
            borderRadius: 6,
            colorSuccess: '#52c41a',
            colorWarning: '#faad14',
            colorError: '#ff4d4f',
            fontSize: 14,
          },
          components: {
            Button: {
              borderRadius: 6,
            },
            Card: {
              borderRadiusLG: 8,
            },
            Input: {
              borderRadius: 6,
            },
          },
        }}
      >
        <AuthProvider>
          <Layout>
            <Component {...pageProps} />
          </Layout>
        </AuthProvider>
      </ConfigProvider>
    </ErrorBoundary>
  );
}