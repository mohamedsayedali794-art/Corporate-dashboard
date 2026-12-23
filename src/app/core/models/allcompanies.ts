export interface CompaniesResponse {
  isSuccess: boolean;
  statusCode: number;
  errorMessage: string;
  errors: string[] | null;
  content: CompaniesContent;
}

export interface CompaniesContent {
  items: Allcompanies[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
}
export interface Allcompanies {
    id:                    string;
    code:                  string;
    name:                  string;
    address:               string;
    icon:                  string;
    phoneNumber:           string;
    contractTypeId:        string;
    contractTypeName:      string;
    contractStartDate:     Date;
    contractEndDate:       Date;
    hrEmployeeName:        string;
    hrEmployeeCode:        string;
    isContractActive:      boolean;
    canManageEmployees:    boolean;
    sendNewClientRequests: boolean;
    categoryId:            string;
    categoryName:          string;
}
