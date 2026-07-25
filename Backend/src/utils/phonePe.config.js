import { StandardCheckoutClient, Env } from 'pg-sdk-node';
 
const clientId = "TEST-M23CVWG6RXFUL_25071";
const clientSecret = "ZjdkODQxOTctNDAxMC00NjFmLTlhYTgtNDliNDE1ZTYyYzk2";
const clientVersion = 1;  
const env = Env.SANDBOX;      
 
export const client = StandardCheckoutClient.getInstance(clientId, clientSecret, clientVersion, env);