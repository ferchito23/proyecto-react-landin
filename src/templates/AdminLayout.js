import React from "react";
import Dashboard from "../admin/Dashboard";


export default function AdminLayout({ children }) {
    return (
        <>
            <Dashboard />
            <div >
                <main >{children}</main>
            </div>

        </>



    );
}
