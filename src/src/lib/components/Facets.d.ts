export type FacetContent<T> = {
  ooi?:      T[],
  matrix?:   T[],
  context?:  T[],
  property?: T[],
  statmod?:  T[],
};

export type RenderContent<T> = {
  el:     T,
  label:  string,
}

export type SelectedContent<T> = {
  type: SearchMode,
  item: T,
}
