import { useParams } from "react-router"

export const Details = () => {
    const { id } = useParams()

    return (
        <section className="rounded-xl border border-gray-200 bg-white p-6">
            <h1 className="text-xl font-bold text-gray-800">Detalle del registro</h1>
            <p className="mt-2 text-sm text-gray-500">
                ID seleccionado: <span className="font-mono text-gray-700">{id}</span>
            </p>
        </section>
    )
}