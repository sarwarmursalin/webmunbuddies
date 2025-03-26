import { service_name, auth_url, service_base_url } from "./ServerConstant";

export default function replacePlaceholderOfUrl(url) {
  let modifiedUrl = url;
  modifiedUrl = modifiedUrl.replaceAll("${auth_url}", auth_url);
  modifiedUrl = modifiedUrl.replaceAll("${service_name}", service_name);
  modifiedUrl = modifiedUrl.replaceAll("${service_base_url}", service_base_url);

  return modifiedUrl;
}
