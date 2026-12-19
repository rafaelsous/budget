export type RootStackParamList = {
  home: undefined;
  new:
    | {
        id?: string;
      }
    | undefined;
  details: {
    id: string;
  };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
