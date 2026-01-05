export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            ipos: {
                Row: {
                    id: string
                    ticker: string
                    company_name: string
                    sector: string | null
                    ipo_price: number
                    shares_offered: number | null
                    total_valuation: number | null
                    per_value: number | null
                    pbv_value: number | null
                    der_value: number | null
                    roe_value: number | null
                    prospektus_usage: string | null
                    prospektus_risk: string | null
                    ai_analysis_raw: Json | null
                    ai_comment: string | null
                    risk_score: number | null
                    risk_category: 'LOW' | 'MEDIUM' | 'HIGH' | null
                    status: 'draft' | 'analyzed' | 'published'
                    ipo_date: string | null
                    created_at: string
                    updated_at: string
                    analyzed_at: string | null
                    published_at: string | null
                    created_by: string | null
                }
                Insert: {
                    id?: string
                    ticker: string
                    company_name: string
                    sector?: string | null
                    ipo_price: number
                    shares_offered?: number | null
                    total_valuation?: number | null
                    per_value?: number | null
                    pbv_value?: number | null
                    der_value?: number | null
                    roe_value?: number | null
                    prospektus_usage?: string | null
                    prospektus_risk?: string | null
                    ai_analysis_raw?: Json | null
                    ai_comment?: string | null
                    risk_score?: number | null
                    risk_category?: 'LOW' | 'MEDIUM' | 'HIGH' | null
                    status?: 'draft' | 'analyzed' | 'published'
                    ipo_date?: string | null
                    created_at?: string
                    updated_at?: string
                    analyzed_at?: string | null
                    published_at?: string | null
                    created_by?: string | null
                }
                Update: {
                    id?: string
                    ticker?: string
                    company_name?: string
                    sector?: string | null
                    ipo_price?: number
                    shares_offered?: number | null
                    total_valuation?: number | null
                    per_value?: number | null
                    pbv_value?: number | null
                    der_value?: number | null
                    roe_value?: number | null
                    prospektus_usage?: string | null
                    prospektus_risk?: string | null
                    ai_analysis_raw?: Json | null
                    ai_comment?: string | null
                    risk_score?: number | null
                    risk_category?: 'LOW' | 'MEDIUM' | 'HIGH' | null
                    status?: 'draft' | 'analyzed' | 'published'
                    ipo_date?: string | null
                    created_at?: string
                    updated_at?: string
                    analyzed_at?: string | null
                    published_at?: string | null
                    created_by?: string | null
                }
            }
            ipo_peers: {
                Row: {
                    id: string
                    ipo_id: string
                    peer_ticker: string
                    peer_name: string | null
                    per_value: number | null
                    pbv_value: number | null
                    market_cap: number | null
                    sector: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    ipo_id: string
                    peer_ticker: string
                    peer_name?: string | null
                    per_value?: number | null
                    pbv_value?: number | null
                    market_cap?: number | null
                    sector?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    ipo_id?: string
                    peer_ticker?: string
                    peer_name?: string | null
                    per_value?: number | null
                    pbv_value?: number | null
                    market_cap?: number | null
                    sector?: string | null
                    created_at?: string
                }
            }
        }
    }
}

// Helper types
export type IPO = Database['public']['Tables']['ipos']['Row']
export type IPOInsert = Database['public']['Tables']['ipos']['Insert']
export type IPOUpdate = Database['public']['Tables']['ipos']['Update']

export type IPOPeer = Database['public']['Tables']['ipo_peers']['Row']
export type IPOPeerInsert = Database['public']['Tables']['ipo_peers']['Insert']

export type RiskCategory = 'LOW' | 'MEDIUM' | 'HIGH'
export type IPOStatus = 'draft' | 'analyzed' | 'published'
