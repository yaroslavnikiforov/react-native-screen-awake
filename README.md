# react-native-screen-awake

A lightweight React Native native module that prevents the screen from sleeping on iOS and Android.

On Android, the module supports both the Old Architecture and the New Architecture (TurboModules). On iOS, it works only with the New Architecture.

## Installation

```sh
npm install @strollerapp/react-native-screen-awake
```

or

```sh
yarn add @strollerapp/react-native-screen-awake
```

then

```sh
cd ios && pod install
```

## Usage

```js
import { activate, deactivate } from '@strollerapp/react-native-screen-awake';
import { useEffect } from 'react';

export function MyScreen() {
  useEffect(() => {
    activate();

    return () => deactivate();
  }, []);

  return null;
}
```

## Behavior

**iOS**: sets `UIApplication.shared.idleTimerDisabled = true`

**Android**: adds `FLAG_KEEP_SCREEN_ON` to the current Activity window

Manual screen lock (power button) is not prevented — this is expected OS behavior

## Platforms

iOS ✅

Android ✅

## Contributing

- [Development workflow](CONTRIBUTING.md#development-workflow)
- [Sending a pull request](CONTRIBUTING.md#sending-a-pull-request)
- [Code of conduct](CODE_OF_CONDUCT.md)

## License

MIT

---

Made with [create-react-native-library](https://github.com/callstack/react-native-builder-bob)
