export const service_name = "servermunbuddies";
export const service_port = 8080;

export const api_gateway_domain = "localhost";
export const api_gateway_port = service_port;

// http://localhost:8080/servermunbuddies/
export const service_base_url =
  "http://" +
  api_gateway_domain +
  ":" +
  api_gateway_port +
  "/" +
  service_name +
  "/";

export const auth_url =
  "http://" + api_gateway_domain + ":" + api_gateway_port + "/auth";

export const communication_url =
  "http://" + api_gateway_domain + ":" + 8090 + "/communication" + "/";
