import { createNavigationContainerRef, StackActions } from "@react-navigation/native"
import type { NavigationState, PartialState } from "@react-navigation/native"
import { RootStackParamList } from "../types/types"

export const navigationRef = createNavigationContainerRef<RootStackParamList>()

type ResetParams =
  | PartialState<NavigationState>
  | {
      index: number
      routes: Array<{ name: keyof RootStackParamList; params?: object }>
    }

export function resetRoot(params: ResetParams = { index: 0, routes: [] }) {
  if (navigationRef.isReady()) {
    navigationRef.resetRoot(params)
  }
}
