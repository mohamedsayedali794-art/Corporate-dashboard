
export interface Employeescorporate {
    isSuccess:    boolean;
    statusCode:   number;
    errorMessage: string;
    errors:       null;
    content:      Content;
}

export interface Content {
    items:      Item[];
    totalCount: number;
    pageNumber: number;
    pageSize:   number;
    pageIndex: number;
}

export interface Item {
    id:         string;
    companyId:  string;
    clientNI:   string;
    clientName: string;
    maxLimit:   number;
    hrName:     string;
    createdAt:  Date;
    updatedAt:  null;
}
