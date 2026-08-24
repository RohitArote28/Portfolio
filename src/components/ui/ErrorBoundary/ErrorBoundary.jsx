import { Component } from 'react';
import { RiAlertLine } from 'react-icons/ri';

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-background-default text-content-primary flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-background-surface border border-background-border flex items-center justify-center text-red-500 mb-6">
                        <RiAlertLine size={28} />
                    </div>
                    <h1 className="text-3xl font-bold mb-4">Something went wrong.</h1>
                    <p className="text-content-secondary max-w-md mb-8 text-[17px]">
                        An unexpected error occurred in the application. Please try refreshing the page.
                    </p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-6 py-3 rounded-full bg-accent-primary text-background-default font-medium hover:bg-content-primary transition-colors"
                    >
                        Refresh Page
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
