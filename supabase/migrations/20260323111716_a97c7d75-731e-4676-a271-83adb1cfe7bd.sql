-- Create certificates table
CREATE TABLE public.certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  image_path text NOT NULL,
  issued_by text,
  issued_date date,
  created_at timestamptz DEFAULT now(),
  uploaded_by uuid REFERENCES auth.users(id) ON DELETE SET NULL
);

ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;

-- Anyone can view certificates
CREATE POLICY "Anyone can view certificates"
ON public.certificates FOR SELECT
TO anon, authenticated
USING (true);

-- Admins can insert
CREATE POLICY "Admins can insert certificates"
ON public.certificates FOR INSERT
TO authenticated
WITH CHECK (has_role(auth.uid(), 'admin'));

-- Admins can delete
CREATE POLICY "Admins can delete certificates"
ON public.certificates FOR DELETE
TO authenticated
USING (has_role(auth.uid(), 'admin'));

-- Admins can update
CREATE POLICY "Admins can update certificates"
ON public.certificates FOR UPDATE
TO authenticated
USING (has_role(auth.uid(), 'admin'));

-- Create storage bucket for certificate images
INSERT INTO storage.buckets (id, name, public)
VALUES ('certificates', 'certificates', true);

-- Storage policies
CREATE POLICY "Anyone can view certificate files"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'certificates');

CREATE POLICY "Admins can upload certificate files"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'certificates' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete certificate files"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'certificates' AND public.has_role(auth.uid(), 'admin'));