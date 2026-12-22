/* eslint-disable */
import * as Router from 'expo-router';

export * from 'expo-router';

declare module 'expo-router' {
  export namespace ExpoRouter {
    export interface __routes<T extends string | object = string> {
      hrefInputParams: { pathname: Router.RelativePathString, params?: Router.UnknownInputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownInputParams } | { pathname: `/`; params?: Router.UnknownInputParams; } | { pathname: `/login`; params?: Router.UnknownInputParams; } | { pathname: `/_sitemap`; params?: Router.UnknownInputParams; } | { pathname: `${'/(app)'}/dashboard` | `/dashboard`; params?: Router.UnknownInputParams; } | { pathname: `${'/(app)'}/permissions` | `/permissions`; params?: Router.UnknownInputParams; } | { pathname: `${'/(app)'}/profiles` | `/profiles`; params?: Router.UnknownInputParams; } | { pathname: `${'/(app)'}/users` | `/users`; params?: Router.UnknownInputParams; };
      hrefOutputParams: { pathname: Router.RelativePathString, params?: Router.UnknownOutputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownOutputParams } | { pathname: `/`; params?: Router.UnknownOutputParams; } | { pathname: `/login`; params?: Router.UnknownOutputParams; } | { pathname: `/_sitemap`; params?: Router.UnknownOutputParams; } | { pathname: `${'/(app)'}/dashboard` | `/dashboard`; params?: Router.UnknownOutputParams; } | { pathname: `${'/(app)'}/permissions` | `/permissions`; params?: Router.UnknownOutputParams; } | { pathname: `${'/(app)'}/profiles` | `/profiles`; params?: Router.UnknownOutputParams; } | { pathname: `${'/(app)'}/users` | `/users`; params?: Router.UnknownOutputParams; };
      href: Router.RelativePathString | Router.ExternalPathString | `/${`?${string}` | `#${string}` | ''}` | `/login${`?${string}` | `#${string}` | ''}` | `/_sitemap${`?${string}` | `#${string}` | ''}` | `${'/(app)'}/dashboard${`?${string}` | `#${string}` | ''}` | `/dashboard${`?${string}` | `#${string}` | ''}` | `${'/(app)'}/permissions${`?${string}` | `#${string}` | ''}` | `/permissions${`?${string}` | `#${string}` | ''}` | `${'/(app)'}/profiles${`?${string}` | `#${string}` | ''}` | `/profiles${`?${string}` | `#${string}` | ''}` | `${'/(app)'}/users${`?${string}` | `#${string}` | ''}` | `/users${`?${string}` | `#${string}` | ''}` | { pathname: Router.RelativePathString | Router.ExternalPathString | `/` | `/login` | `/_sitemap` | `${'/(app)'}/dashboard` | `/dashboard` | `${'/(app)'}/permissions` | `/permissions` | `${'/(app)'}/profiles` | `/profiles` | `${'/(app)'}/users` | `/users`; params?: Router.UnknownInputParams; };
    }
  }
}
