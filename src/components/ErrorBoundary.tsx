import { Component, type ErrorInfo, type ReactNode } from 'react';
import { detectInitialLocale } from '../i18n/LocaleContext';
import { UI_STRINGS } from '../i18n/ui';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    const copy = UI_STRINGS[detectInitialLocale()].errorBoundary;
    return {
      hasError: true,
      message: error.message || copy.fallbackMsg,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      const copy = UI_STRINGS[detectInitialLocale()].errorBoundary;
      return (
        <div className="flex h-screen w-screen flex-col items-center justify-center bg-[#050A14] p-6 text-center text-[#F0F7FF]">
          <div className="ark-panel ark-brackets ark-led-top max-w-md rounded-2xl p-6">
            <h1 className="text-xl font-bold text-[#F0F7FF]">{copy.title}</h1>
            <p className="mt-2 text-sm text-[#A9C2DB]">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="ark-glow-cyan mt-5 rounded-lg bg-[#38E8FF] px-4 py-2 text-sm font-semibold text-[#04101D] hover:bg-[#6DF0FF]"
            >
              {copy.reloadBtn}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
