import { TurboModuleRegistry, type TurboModule } from 'react-native';

export interface Spec extends TurboModule {
  activate(): void;
  deactivate(): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('ScreenAwake');
