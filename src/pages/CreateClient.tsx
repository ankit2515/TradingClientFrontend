import ClientForm from "../components/ClientForm";
import type { CreateClientDto } from "../interfaces/client";
import { createClientAccount } from "../services/clientService";

const CreateClient = () => {

    const handleCreate = async (
        client: CreateClientDto
    ) => {

        try {

            const response = await createClientAccount(client);

            alert(response.message);

        }
        catch (error: any) {

            if (error.response) {

                alert(error.response.data.message);

            }
            else {

                alert("Server Error");

            }

        }

    };

    return (

        <>

            <h2>Create Client</h2>

            <ClientForm
                onSubmit={handleCreate}
            />

        </>

    );

};

export default CreateClient;