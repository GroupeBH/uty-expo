import { useRouter } from 'expo-router';
import { useCallback, useRef } from 'react';

import { useAppSelector } from '@/state/store';
import { selectIsAuthenticated } from '@/state/slices/authSlice';

type PendingAction = () => void;

/**
 * Hook to gate actions behind authentication.
 * If user is not authenticated, opens login modal.
 * After successful login, the pending action is executed.
 */
export function useAuthGate() {
  const router = useRouter();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const pendingActionRef = useRef<PendingAction | null>(null);

  /**
   * Require authentication before executing an action.
   * If authenticated, executes immediately.
   * If not, opens login modal and stores the action for later.
   */
  const requireAuth = useCallback(
    (action: PendingAction) => {
      if (isAuthenticated) {
        action();
        return;
      }

      // Store the action for after login
      pendingActionRef.current = action;

      // Open login modal
      router.push('/auth/modal');
    },
    [isAuthenticated, router]
  );

  /**
   * Execute any pending action after successful login.
   * Call this from the login modal after authentication succeeds.
   */
  const executePendingAction = useCallback(() => {
    if (pendingActionRef.current) {
      pendingActionRef.current();
      pendingActionRef.current = null;
    }
  }, []);

  /**
   * Clear pending action (e.g., when user cancels login).
   */
  const clearPendingAction = useCallback(() => {
    pendingActionRef.current = null;
  }, []);

  return {
    isAuthenticated,
    requireAuth,
    executePendingAction,
    clearPendingAction,
  };
}

// Global pending action store for cross-component communication
let globalPendingAction: PendingAction | null = null;

export function setGlobalPendingAction(action: PendingAction | null) {
  globalPendingAction = action;
}

export function getGlobalPendingAction(): PendingAction | null {
  return globalPendingAction;
}

export function executeGlobalPendingAction() {
  if (globalPendingAction) {
    globalPendingAction();
    globalPendingAction = null;
  }
}

export function clearGlobalPendingAction() {
  globalPendingAction = null;
}

