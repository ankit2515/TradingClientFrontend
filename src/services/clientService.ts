import type { CreateClientDto } from "../interfaces/client";
import { createClient } from "../api/clientAccountApi";

export const createClientAccount = async (
    dto: CreateClientDto
) => {

    return await createClient(dto);

};