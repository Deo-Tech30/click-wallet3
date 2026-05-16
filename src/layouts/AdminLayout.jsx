import Sidebar
from "../components/admin/Sidebar";

import { Link } from "react-router-dom";
function AdminLayout({
  children,
}) {

  return (

    <div
      style={{
        display: "flex",
      }}
    >

<a href="/admin/applications">
  Applications
</a>




      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "20px",
        }}
      >

        {children}

      </div>

    </div>
  );
}

export default AdminLayout;