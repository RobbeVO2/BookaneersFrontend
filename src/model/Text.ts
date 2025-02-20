export interface Text {
  id: string;
  title: string;
  content: string;
}

export type TextData = Omit<Text, "id">
