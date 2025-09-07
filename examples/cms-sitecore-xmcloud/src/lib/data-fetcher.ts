import {
  AxiosDataFetcher,
  AxiosResponse,
} from "@sitecore-jss/sitecore-jss-nextjs";


export function dataFetcher<ResponseType>(
  url: string,
  data?: unknown,
): Promise<AxiosResponse<ResponseType>> {
  return new AxiosDataFetcher().fetch<ResponseType>(url, data);
}
