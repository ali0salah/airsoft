export interface Address {
  results?: number;
  status: string;
  message: string;
  data: Data[];
}
export interface Data {
  _id?: string;
  name: string;
  details: string;
  phone: string;
  city: string;
}
