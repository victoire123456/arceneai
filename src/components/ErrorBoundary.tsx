import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertCircle, RotateCcw } from "lucide-react";

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
  theme?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error inside ErrorBoundary:", error, errorInfo);
  }

  public handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      const isDark = this.props.theme === "dark";

      return (
        <div className={`min-h-[400px] flex flex-col items-center justify-center p-8 rounded-2xl border text-center transition-all ${
          isDark 
            ? "bg-slate-950/60 border-slate-800 text-white" 
            : "bg-white border-slate-200 text-slate-800"
        }`} id="error-boundary-container">
          <div className="w-12 h-12 bg-rose-500/10 rounded-full flex items-center justify-center text-rose-500 border border-rose-500/20 mb-4 animate-bounce">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold tracking-tight mb-2">Something went wrong during render</h3>
          <p className="text-xs text-slate-400 max-w-md mb-6 leading-relaxed">
            The application intercepted an internal UI state rendering mistake. We have gracefully caught it to prevent the entire screen from going blank.
          </p>
          {this.state.error && (
            <div className={`text-[10px] font-mono px-3 py-2 rounded-lg mb-6 max-w-lg overflow-x-auto text-left ${
              isDark ? "bg-slate-900 border border-slate-800 text-rose-300" : "bg-slate-50 border border-slate-200 text-rose-600"
            }`}>
              {this.state.error.message || String(this.state.error)}
            </div>
          )}
          <button
            onClick={this.handleReset}
            className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-semibold transition shadow-lg shadow-purple-600/20 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '3s' }} />
            Reload Workspace
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
