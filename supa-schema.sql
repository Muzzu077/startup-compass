-- Run this script in your Supabase SQL Editor

-- 1. Create a validations table
CREATE TABLE public.validations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  idea_summary TEXT NOT NULL,
  classification TEXT NOT NULL,
  final_score NUMERIC(4,1) NOT NULL,
  result JSONB NOT NULL,
  is_public BOOLEAN DEFAULT false
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.validations ENABLE ROW LEVEL SECURITY;

-- 3. Create Policies

-- Policy: Users can view their own validations
CREATE POLICY "Users can view own validations" 
ON public.validations 
FOR SELECT 
USING (auth.uid() = user_id);

-- Policy: Users can insert their own validations
CREATE POLICY "Users can insert own validations" 
ON public.validations 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Policy: Users can delete their own validations
CREATE POLICY "Users can delete own validations" 
ON public.validations 
FOR DELETE 
USING (auth.uid() = user_id);

-- Policy: Users can update their own validations (for making them public)
CREATE POLICY "Users can update own validations" 
ON public.validations 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Policy: Anyone can view public validations (for Shareable Reports)
CREATE POLICY "Anyone can view public validations"
ON public.validations
FOR SELECT
USING (is_public = true);

-- 4. Set up Realtime (Optional, but good practice)
alter publication supabase_realtime add table validations;
