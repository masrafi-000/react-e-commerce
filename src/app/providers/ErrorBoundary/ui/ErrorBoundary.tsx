import { PageError } from '@/widgets/PageError';
import * as React from 'react'

interface ErrorboundaryProps {
    children: React.ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
}

export class ErrorBoundary  extends React.Component<ErrorboundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorboundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
   
    console.log(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <PageError />;
    }

    return this.props.children; 
  }
}