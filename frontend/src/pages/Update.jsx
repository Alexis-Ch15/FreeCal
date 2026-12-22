import { useParams } from "react-router"
import { Form } from "../components/create/Form"

export const Update = () => {
    const { id } = useParams()

    return (
        <section className="space-y-4">
            <header className="rounded-xl border border-gray-200 bg-white p-6">
                <h1 className="text-xl font-bold text-gray-800">Actualizar registro</h1>
                <p className="mt-1 text-sm text-gray-500">
                    Editando ID: <span className="font-mono text-gray-700">{id}</span>
                </p>
            </header>
            <Form />
        </section>
    )
}