export type RootStackParamList = {
  home: undefined;
  new: undefined;
  details: {
    id: string;
  };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
