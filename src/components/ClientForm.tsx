import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import type { CreateClientDto } from "@/interfaces/client";
import { createClientSchema } from "@/schema/createClientSchema";
import type { CreateClientForm } from "@/schema/createClientSchema";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface Props {
    onSubmit: (client: CreateClientDto) => Promise<void>;
}

export default function ClientForm({ onSubmit }: Props) {

    const form = useForm<CreateClientForm>({
        resolver: zodResolver(createClientSchema),
        defaultValues: {
            fullName: "",
            panNumber: "",
            dob: "",
            mobile: "",
            email: "",
            accountType: "",
            segment: "",
        },
    });

    const submit = async (values: CreateClientForm) => {
        await onSubmit(values);
    };

    return (
        <Card className="max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle>Create Client</CardTitle>
            </CardHeader>

            <CardContent>
                <form
                    onSubmit={form.handleSubmit(submit)}
                    className="space-y-6"
                >
                    {/* Full Name */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">
                            Full Name
                        </label>

                        <Controller
                            name="fullName"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <>
                                    <Input
                                        placeholder="Enter Full Name"
                                        {...field}
                                    />

                                    {fieldState.error && (
                                        <p className="text-sm text-red-500">
                                            {fieldState.error.message}
                                        </p>
                                    )}
                                </>
                            )}
                        />
                    </div>

                    {/* PAN Number */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">
                            PAN Number
                        </label>

                        <Controller
                            name="panNumber"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <>
                                    <Input
                                        placeholder="ABCDE1234F"
                                        {...field}
                                    />

                                    {fieldState.error && (
                                        <p className="text-sm text-red-500">
                                            {fieldState.error.message}
                                        </p>
                                    )}
                                </>
                            )}
                        />
                    </div>

                    {/* DOB */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">
                            Date of Birth
                        </label>

                        <Controller
                            name="dob"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <>
                                    <Input
                                        type="date"
                                        {...field}
                                    />

                                    {fieldState.error && (
                                        <p className="text-sm text-red-500">
                                            {fieldState.error.message}
                                        </p>
                                    )}
                                </>
                            )}
                        />
                    </div>

                    {/* Mobile */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">
                            Mobile
                        </label>

                        <Controller
                            name="mobile"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <>
                                    <Input
                                        placeholder="9876543210"
                                        {...field}
                                    />

                                    {fieldState.error && (
                                        <p className="text-sm text-red-500">
                                            {fieldState.error.message}
                                        </p>
                                    )}
                                </>
                            )}
                        />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">
                            Email
                        </label>

                        <Controller
                            name="email"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <>
                                    <Input
                                        type="email"
                                        placeholder="example@email.com"
                                        {...field}
                                    />

                                    {fieldState.error && (
                                        <p className="text-sm text-red-500">
                                            {fieldState.error.message}
                                        </p>
                                    )}
                                </>
                            )}
                        />
                    </div>

                    {/* Account Type */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">
                            Account Type
                        </label>

                        <Controller
                            name="accountType"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <>
                                    <Select
                                        value={field.value}
                                        onValueChange={field.onChange}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Account Type" />
                                        </SelectTrigger>

                                        <SelectContent>
                                            <SelectItem value="Individual">
                                                Individual
                                            </SelectItem>

                                            <SelectItem value="Joint">
                                                Joint
                                            </SelectItem>

                                            <SelectItem value="Corporate">
                                                Corporate
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>

                                    {fieldState.error && (
                                        <p className="text-sm text-red-500">
                                            {fieldState.error.message}
                                        </p>
                                    )}
                                </>
                            )}
                        />
                    </div>

                    {/* Segment */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">
                            Segment
                        </label>

                        <Controller
                            name="segment"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <>
                                    <Select
                                        value={field.value}
                                        onValueChange={field.onChange}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Segment" />
                                        </SelectTrigger>

                                        <SelectContent>
                                            <SelectItem value="Equity">
                                                Equity
                                            </SelectItem>

                                            <SelectItem value="Derivatives">
                                                Derivatives
                                            </SelectItem>

                                            <SelectItem value="Commodity">
                                                Commodity
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>

                                    {fieldState.error && (
                                        <p className="text-sm text-red-500">
                                            {fieldState.error.message}
                                        </p>
                                    )}
                                </>
                            )}
                        />
                    </div>

                    <Button
                        type="submit"
                        className="w-full"
                    >
                        Create Client
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}