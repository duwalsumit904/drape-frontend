export interface LoginResponse{
    access_token: string;
    refresh_token: string;
    token_type: string;
    user_type: string;
}

export interface User {
    user_id: string;
    email: string;
    user_type: string;
   
}


export interface RefreshTokenRequest{
    refresh_token: string;
}

export interface CustomerProfileResponse{
    full_name: string;
    phone: string;
    customer_type: string;
}


export interface CustomerRegisterResponse {
    message: string,
    user_id: string,
    email: String

}


export interface CustomerUpdateResponse {

    full_name: string,
    phone: string


}