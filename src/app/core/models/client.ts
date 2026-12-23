
export interface Client {
    isSuccess:    boolean;
    statusCode:   number;
    errorMessage: null;
    errors:       null;
    content:      Content;
}

export interface Content {
    corporateId:      string;
    corporateName:    string;
    icon:             string;
    categoryName:     string;
    employeeId:       string;
    fullName:         string;
    type:             string;
    accessToken:      string;
    refreshToken:     string;
    minutestoExpire:  number;
    refTokenExpireAt: Date;
}
