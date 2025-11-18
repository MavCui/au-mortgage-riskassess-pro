export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      batch_jobs: {
        Row: {
          approved_count: number | null
          completed_at: string | null
          created_at: string | null
          declined_count: number | null
          error_message: string | null
          file_name: string
          id: string
          job_name: string
          processed_records: number | null
          referred_count: number | null
          started_at: string | null
          status: string | null
          total_records: number | null
        }
        Insert: {
          approved_count?: number | null
          completed_at?: string | null
          created_at?: string | null
          declined_count?: number | null
          error_message?: string | null
          file_name: string
          id?: string
          job_name: string
          processed_records?: number | null
          referred_count?: number | null
          started_at?: string | null
          status?: string | null
          total_records?: number | null
        }
        Update: {
          approved_count?: number | null
          completed_at?: string | null
          created_at?: string | null
          declined_count?: number | null
          error_message?: string | null
          file_name?: string
          id?: string
          job_name?: string
          processed_records?: number | null
          referred_count?: number | null
          started_at?: string | null
          status?: string | null
          total_records?: number | null
        }
        Relationships: []
      }
      economic_scenarios: {
        Row: {
          cpi_yoy: number
          created_at: string | null
          credit_spread: number
          description: string | null
          id: string
          is_active: boolean | null
          mortgage_rate: number
          scenario_name: string
          tier: string
          unemployment_rate: number
        }
        Insert: {
          cpi_yoy: number
          created_at?: string | null
          credit_spread: number
          description?: string | null
          id?: string
          is_active?: boolean | null
          mortgage_rate: number
          scenario_name: string
          tier: string
          unemployment_rate: number
        }
        Update: {
          cpi_yoy?: number
          created_at?: string | null
          credit_spread?: number
          description?: string | null
          id?: string
          is_active?: boolean | null
          mortgage_rate?: number
          scenario_name?: string
          tier?: string
          unemployment_rate?: number
        }
        Relationships: []
      }
      loan_applications: {
        Row: {
          applicant_name: string | null
          application_date: string | null
          created_at: string | null
          credit_age_months: number | null
          credit_lines: number | null
          debt_income_ratio: number | null
          delinquent_lines: number | null
          derogatory_records: number | null
          id: string
          job_type: string | null
          loan_amount: number
          loan_reason: string | null
          mortgage_due: number | null
          property_value: number | null
          recent_inquiries: number | null
          status: string | null
          updated_at: string | null
          years_on_job: number | null
        }
        Insert: {
          applicant_name?: string | null
          application_date?: string | null
          created_at?: string | null
          credit_age_months?: number | null
          credit_lines?: number | null
          debt_income_ratio?: number | null
          delinquent_lines?: number | null
          derogatory_records?: number | null
          id?: string
          job_type?: string | null
          loan_amount: number
          loan_reason?: string | null
          mortgage_due?: number | null
          property_value?: number | null
          recent_inquiries?: number | null
          status?: string | null
          updated_at?: string | null
          years_on_job?: number | null
        }
        Update: {
          applicant_name?: string | null
          application_date?: string | null
          created_at?: string | null
          credit_age_months?: number | null
          credit_lines?: number | null
          debt_income_ratio?: number | null
          delinquent_lines?: number | null
          derogatory_records?: number | null
          id?: string
          job_type?: string | null
          loan_amount?: number
          loan_reason?: string | null
          mortgage_due?: number | null
          property_value?: number | null
          recent_inquiries?: number | null
          status?: string | null
          updated_at?: string | null
          years_on_job?: number | null
        }
        Relationships: []
      }
      risk_assessments: {
        Row: {
          application_id: string | null
          assessment_date: string | null
          confidence_score: number | null
          created_at: string | null
          decision: string
          ead_estimate: number | null
          economic_tier: string
          expected_loss: number | null
          id: string
          lgd_estimate: number | null
          model_version: string | null
          pd_probability: number
          risk_grade: string | null
          risk_score: number
        }
        Insert: {
          application_id?: string | null
          assessment_date?: string | null
          confidence_score?: number | null
          created_at?: string | null
          decision: string
          ead_estimate?: number | null
          economic_tier: string
          expected_loss?: number | null
          id?: string
          lgd_estimate?: number | null
          model_version?: string | null
          pd_probability: number
          risk_grade?: string | null
          risk_score: number
        }
        Update: {
          application_id?: string | null
          assessment_date?: string | null
          confidence_score?: number | null
          created_at?: string | null
          decision?: string
          ead_estimate?: number | null
          economic_tier?: string
          expected_loss?: number | null
          id?: string
          lgd_estimate?: number | null
          model_version?: string | null
          pd_probability?: number
          risk_grade?: string | null
          risk_score?: number
        }
        Relationships: [
          {
            foreignKeyName: "risk_assessments_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "loan_applications"
            referencedColumns: ["id"]
          },
        ]
      }
      stress_test_results: {
        Row: {
          approval_rate: number
          average_pd: number
          created_at: string | null
          expected_defaults: number
          expected_loss: number
          id: string
          portfolio_size: number
          scenario_id: string | null
          test_date: string | null
          total_exposure: number
        }
        Insert: {
          approval_rate: number
          average_pd: number
          created_at?: string | null
          expected_defaults: number
          expected_loss: number
          id?: string
          portfolio_size: number
          scenario_id?: string | null
          test_date?: string | null
          total_exposure: number
        }
        Update: {
          approval_rate?: number
          average_pd?: number
          created_at?: string | null
          expected_defaults?: number
          expected_loss?: number
          id?: string
          portfolio_size?: number
          scenario_id?: string | null
          test_date?: string | null
          total_exposure?: number
        }
        Relationships: [
          {
            foreignKeyName: "stress_test_results_scenario_id_fkey"
            columns: ["scenario_id"]
            isOneToOne: false
            referencedRelation: "economic_scenarios"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
