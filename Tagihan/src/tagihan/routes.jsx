
import React from 'react';
import TableTagihanPage from './containers/TableTagihanPage'
import DetailTagihanPage from './containers/DetailTagihanPage'
import AddTagihanPage from './containers/AddTagihanPage'

const tagihanRoutes = [
{ 
    path: "/tagihan",
    element: <TableTagihanPage />,
  }	
,
{ 
    path: "/tagihan/tambah",
    element: <AddTagihanPage />,
  }	
,
{ 
    path: "/tagihan/:id",
    element: <DetailTagihanPage />,
  }	

]

export default tagihanRoutes
