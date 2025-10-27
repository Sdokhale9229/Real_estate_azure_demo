import React from "react";
import Cards from "./Cards";
import Table from "./Table";
import { ModalContextProvider } from "./ModalContext";
const UserManagement = () => {
  return (
    <>
    <ModalContextProvider>
     <Cards/>
     <Table/>
     </ModalContextProvider>
    </>
  );
}

export default UserManagement;