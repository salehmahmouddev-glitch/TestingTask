import { TextEncoder, TextDecoder } from 'util';

const nodeFetch = globalThis.fetch;
const nodeResponse = globalThis.Response;
const nodeRequest = globalThis.Request;
const nodeHeaders = globalThis.Headers;

Object.assign(global, {
  TextEncoder,
  TextDecoder,
  fetch: nodeFetch,
  Response: nodeResponse,
  Request: nodeRequest,
  Headers: nodeHeaders,
});
