/* eslint-disable */
import * as Router from 'expo-router';

export * from 'expo-router';

declare module 'expo-router' {
  export namespace ExpoRouter {
    export interface __routes<T extends string = string> extends Record<string, unknown> {
      StaticRoutes: `/` | `/(authFragments)` | `/(authFragments)/SignUpScreen` | `/(authFragments)/VerifyOTP` | `/(mainFragments)` | `/(mainFragments)/` | `/(mainFragments)/history` | `/(mainFragments)/profile` | `/SignUpScreen` | `/VerifyOTP` | `/_sitemap` | `/history` | `/profile` | `/socket`;
      DynamicRoutes: never;
      DynamicRouteTemplate: never;
    }
  }
}
