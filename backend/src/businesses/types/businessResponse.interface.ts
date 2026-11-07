
export interface BusinessResponseInterface {
  id: string;
  business_name: string;
  business_type: string;
  business_email: string ;
  business_phone: string ;
  business_address: string ;
  owner_id: string;
  is_active: boolean;
  is_verified: boolean;
  created_at: Date;
  updated_at: Date;
}