-- شغّل هذا الكود مرة واحدة في SQL Editor في Supabase لتفعيل إنشاء الحسابات من لوحة الإدارة وتحديث الحصص:

-- 1. السماح للإدارة بإضافة وتعديل الملفات الشخصية للطلاب والمعلمين من لوحة التحكم
create policy "Admin inserts and updates profiles"
on public.profiles for all
using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'))
with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

-- 2. السماح للمعلم بتحديث عداد الحصص لطلابه فقط عند تسجيل الحصة
create policy "Teacher updates used_sessions for own students"
on public.enrollments for update
using (teacher_id = auth.uid())
with check (teacher_id = auth.uid());
