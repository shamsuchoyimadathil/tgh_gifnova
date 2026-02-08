import { TApiResponse } from "@/services/fetch/useFetchPagination";
import axios, {
    AxiosError,
    AxiosInstance,
    AxiosRequestConfig,
    AxiosResponse,
} from "axios";
import type { InternalAxiosRequestConfig } from "axios";

const service = axios.create({
    timeout: 60000,
});

const onRequest = (config: AxiosRequestConfig): InternalAxiosRequestConfig => {
    const cfg = config as InternalAxiosRequestConfig;
    return cfg;
};

const onRequestError = (error: AxiosError): Promise<AxiosError> =>
    Promise.reject(error);

const onResponse = (response: AxiosResponse<TApiResponse>): AxiosResponse =>
    response;

const onResponseError = (
    error: AxiosError<TApiResponse>,
): Promise<AxiosError> => {
    if (error && error.response) {
        //
        console.log({ error })
    }

    return Promise.reject(error);
};

function setupInterceptorsTo(axiosInstance: AxiosInstance): AxiosInstance {
    axiosInstance.interceptors.request.use(onRequest, onRequestError);
    axiosInstance.interceptors.response.use(onResponse, onResponseError);
    return axiosInstance;
}

export default setupInterceptorsTo(service);
