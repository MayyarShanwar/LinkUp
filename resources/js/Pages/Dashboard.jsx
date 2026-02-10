import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import ChatBox from "@/Components/ChatBox";

export default function Dashboard() {
    const rootUrl = "http://localhost:8000";
    return (
        <AuthenticatedLayout
            // header={
            //     <h2 className="text-xl font-semibold leading-tight text-[--primary]">
            //         LinkUp
            //     </h2>
            // }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 flex justify-center">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg w-3/4">
                        <ChatBox rootUrl={rootUrl} />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
