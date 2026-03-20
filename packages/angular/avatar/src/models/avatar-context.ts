import { InjectionToken, WritableSignal } from '@angular/core';

export type AvatarStatus = 'idle' | 'loading' | 'loaded' | 'error';

export interface AvatarContext {
  status: WritableSignal<AvatarStatus>;
}

export const AVATAR_CONTEXT = new InjectionToken<AvatarContext>('AspectAvatarContext');
