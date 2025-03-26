export default function buildUrl({
  baseURL,
  apiFunction,
  dbTableWithSchema,
  whereClause,
  sortByColumn,
  sortOrder,
  offset,
  count,
}) {
  let url = "";
  if (baseURL !== undefined && baseURL != null) {
    url = url.concat(baseURL);
  }
  if (apiFunction !== undefined && apiFunction != null) {
    url = url.concat(apiFunction).concat("?");
  }
  if (dbTableWithSchema !== undefined && dbTableWithSchema != null) {
    url = url
      .concat("dbTableWithSchema=")
      .concat(dbTableWithSchema)
      .concat("&");
  }
  if (whereClause !== undefined && whereClause != null) {
    url = url
      .concat("whereClause=")
      .concat(encodeURIComponent(whereClause))
      .concat("&");
  }
  if (sortByColumn !== undefined && sortByColumn != null) {
    url = url.concat("sortByColumn=").concat(sortByColumn).concat("&");
  }
  if (sortOrder !== undefined && sortOrder != null) {
    url = url.concat("sortOrder=").concat(sortOrder).concat("&");
  }
  if (offset !== undefined && offset != null) {
    url = url.concat("offset=").concat(String(offset)).concat("&");
  }
  if (count !== undefined && count != null) {
    url = url.concat("count=").concat(String(count)).concat("&");
  }
  let urlString = url.toString();
  if (urlString.endsWith("?") || urlString.endsWith("&")) {
    urlString = urlString.substring(0, urlString.length - 1);
  }
  //log.info("DataAPI url = " + urlString);
  return urlString;
}
