export interface Item {
  id: string;
  name: string;
  boughtDate: string;
  listedDate?: string;
  soldDate?: string;
  boughtPrice: Pence;
  soldPrice?: Pence;
  status: Status;
  platform?: Platform;
}

type Pence = number;

type Status = "listed" | "sold" | "unlisted";

type Platform = "ebay" | "vinted";
