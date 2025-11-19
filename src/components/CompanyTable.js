import React, { useEffect, useState } from "react";
import MaterialTable, { MTableToolbar } from "@material-table/core";
import { TablePagination } from "@mui/material";
import { getCompanies } from "../services/CompanyService";

const CompanyTable = () => {
    const [companies, setCompanies] = useState([]);

 useEffect(() => {
        setCompanies(getCompanies());
    }, []);

    const columns = [
        { title: "ID", field: "id" },
        { title: "Company Name", field: "name" },
        {
            title: "Location",
            field: "location",
            filtering: true,
        },
        {
            title: "Industry",
            field: "industry",
            filtering: true,
            filterComponent: ({ columnDef, onFilterChanged }) => {

                const industryOptions = [...new Set(companies.map(c => c.industry))];

                return (
                    <select
                        onChange={(e) =>
                            onFilterChanged(columnDef.tableData.id, e.target.value)
                        }
                        onFocus={(e) => (e.target.style.border = "2px solid #1976d2")} 
                        onBlur={(e) => (e.target.style.border = "1px solid #ccc")}     
                        style={{
                            width: "100%",
                            height: "55px",
                            padding: "6px 8px",
                            borderRadius: "4px",
                            border: "1px solid #ccc",
                            outline: "none",
                        }}
                    >
                    <option value="">All</option>
                    {industryOptions.map((ind, idx) => (
                        <option key={idx} value={ind}>{ind}</option>
                        ))}
                    </select>
                );
            }
        }
     ];
    return (
        <div style={{ maxWidth: "80%", margin: "20px auto" }}>
            <MaterialTable
                title=""
                columns={columns}
                data={companies}
                options={{
                    title:false,
                    searching:true,
                    filtering: true,
                    sorting: true,
                    paging: true,
                    pageSize: 5,
                    emptyRowsWhenPaging: false,
                    headerStyle: {
                        backgroundColor: "#d2196fff",
                        fontWeight: "bold",
                        color: "white",
                    }
                }}
                components={{
    Toolbar: (props) => (
        <div style={{ padding: "16px" }}>
            <h2 style={{
                color: "#d2196fff",
                margin: 0,
                fontWeight: "bold"
            }}>
                Companies Directory
            </h2>
            <MTableToolbar {...props} />
        </div>
    ),
    Pagination: (props) => (
        <TablePagination {...props} rowsPerPageOptions={[5, 10, 20]} />
    )
}}
            />
        </div>
    );
};
export default CompanyTable;
