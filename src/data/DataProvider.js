import axios from "axios";
import replacePlaceholderOfUrl from "./UrlEditor.js";

async function getAPI(url, token = undefined, abortController = undefined) {
  const replacedUrl = replacePlaceholderOfUrl(url);
  console.log("Calling get = " + url);
  const headers = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers.Authorization = "Bearer " + token;
  }
  return axios.get(replacedUrl, {
    headers: headers,
    signal: abortController?.signal,
  });
}

async function postAPI(
  url,
  body,
  token = undefined,
  abortController = undefined
) {
  const replacedUrl = replacePlaceholderOfUrl(url);
  const stringifiedBody = JSON.stringify(body);
  console.log("Calling post = " + replacedUrl);
  console.log("with body = " + stringifiedBody);
  const headers = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers.Authorization = "Bearer " + token;
  }
  return axios.post(replacedUrl, stringifiedBody, {
    headers: headers,
    signal: abortController?.signal,
  });
}

async function deleteAPI(url, token = undefined, abortController = undefined) {
  const replacedUrl = replacePlaceholderOfUrl(url);
  console.log("Calling get = " + url);
  const headers = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers.Authorization = "Bearer " + token;
  }
  return axios.delete(replacedUrl, {
    headers: headers,
    signal: abortController?.signal,
  });
}

export { getAPI, postAPI, deleteAPI };
