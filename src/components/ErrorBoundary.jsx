import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
    this.setState({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '40px',
          background: '#111',
          color: '#ff4a4a',
          fontFamily: 'monospace',
          minHeight: '100vh',
          boxSizing: 'border-box'
        }}>
          <h2 style={{ color: '#fff', borderBottom: '1px solid #ff4a4a', paddingBottom: '10px' }}>
            ICC RUNTIME EXCEPTION DETECTED
          </h2>
          <p style={{ fontSize: '18px', fontWeight: 'bold' }}>
            {this.state.error && this.state.error.toString()}
          </p>
          <pre style={{
            background: '#222',
            padding: '20px',
            border: '1px solid #333',
            overflowX: 'auto',
            color: '#aaa',
            fontSize: '13px',
            lineHeight: '1.5'
          }}>
            {this.state.error && this.state.error.stack}
          </pre>
          <div style={{ marginTop: '20px', color: '#888' }}>
            Please capture this screen or share the text above so we can trace the exact component bug.
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
