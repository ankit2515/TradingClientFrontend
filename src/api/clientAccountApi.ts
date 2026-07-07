import api from "./axios";
import type { CreateClientDto, ApiResponse } from "../interfaces/client";

export const createClient = async (
    dto: CreateClientDto
): Promise<ApiResponse> => {

    const response = await api.post<ApiResponse>(
        "/clients",
        dto
    );

    return response.data;
};