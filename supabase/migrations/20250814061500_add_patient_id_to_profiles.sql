-- Add patient_id column to profiles table
ALTER TABLE profiles 
ADD COLUMN patient_id VARCHAR(5) UNIQUE;

-- Create index for faster patient_id lookups
CREATE INDEX idx_profiles_patient_id ON profiles(patient_id);

-- Create a function to generate unique patient IDs
CREATE OR REPLACE FUNCTION generate_patient_id()
RETURNS TEXT AS $$
DECLARE
    new_id TEXT;
    done BOOLEAN := FALSE;
BEGIN
    WHILE NOT done LOOP
        -- Generate a 5-digit random number (10000-99999)
        new_id := (10000 + FLOOR(RANDOM() * 90000))::TEXT;
        
        -- Check if this ID already exists
        IF NOT EXISTS (SELECT 1 FROM profiles WHERE patient_id = new_id) THEN
            done := TRUE;
        END IF;
    END LOOP;
    
    RETURN new_id;
END;
$$ LANGUAGE plpgsql;

-- Create a trigger function to automatically assign patient_id
CREATE OR REPLACE FUNCTION assign_patient_id()
RETURNS TRIGGER AS $$
BEGIN
    -- Only assign if patient_id is NULL
    IF NEW.patient_id IS NULL THEN
        NEW.patient_id := generate_patient_id();
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically assign patient_id on insert
CREATE TRIGGER trigger_assign_patient_id
    BEFORE INSERT ON profiles
    FOR EACH ROW
    EXECUTE FUNCTION assign_patient_id();

-- Update existing profiles that don't have patient_id
UPDATE profiles 
SET patient_id = generate_patient_id() 
WHERE patient_id IS NULL;
