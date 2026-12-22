import { Form } from "../components/create/Form.jsx"

export const Create = () => {
    return (
        <section className="space-y-4">
            <header className="rounded-xl border border-gray-200 bg-white p-6">
                <h1 className="text-xl font-bold text-gray-800">Registrar cliente y proyecto</h1>
                <p className="mt-1 text-sm text-gray-500">
                    Completa los datos para crear el registro y enviar credenciales de acceso.
                </p>
            </header>
            <Form />
        </section>
    )
}