-- ============================================================
--  الحكمدار ستور — بيانات أولية (Seed)
--  مولّد من src/data/products.ts — نفس الـ 24 منتج الحاليين
--  شغّل migrations.sql الأول، وبعدين هذا الملف في Supabase SQL Editor
--  الأسعار كلها NULL = "السعر عبر واتساب" (زي الموقع الحالي)
-- ============================================================

-- الأقسام
INSERT INTO categories (slug, name, tagline, icon, href, sort_order) VALUES
  ('new-phones', 'موبايلات جديدة', 'أحدث الموديلات بعلبتها وضمانها', '📱', '/category/new-phones', 1),
  ('used-phones', 'موبايلات استعمال', 'مفحوصة ومضمونة — الحالة مكتوبة بصراحة', '♻️', '/category/used-phones', 2),
  ('android', 'أندرويد', 'سامسونج وشاومي وأوبو وريلمي وفيفو', '🤖', '/category/android', 3),
  ('iphone', 'آيفون', 'جديد ومستعمل — أصلي ومفحوص', '🍏', '/category/iphone', 4),
  ('accessories', 'إكسسوارات', 'جرابات، حماية، شواحن، سماعات، ساعات', '🎧', '/category/accessories', 5),
  ('maintenance', 'صيانة', 'شاشات وبطاريات وسوفت وير — فحص قبل الإصلاح', '🔧', '/maintenance', 6),
  ('offers', 'عروض', 'عروض المتجر الحالية — بدون أسعار وهمية', '🏷️', '/offers', 7)
ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, tagline = EXCLUDED.tagline, icon = EXCLUDED.icon, href = EXCLUDED.href, sort_order = EXCLUDED.sort_order;

-- الماركات
INSERT INTO brands (id, name) VALUES
  ('apple', 'Apple'),
  ('samsung', 'Samsung'),
  ('xiaomi', 'Xiaomi'),
  ('oppo', 'Oppo'),
  ('realme', 'Realme'),
  ('vivo', 'Vivo'),
  ('general', 'عام')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;

-- المنتجات (24 منتج)
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'iphone-15-pro-max', 'iPhone 15 Pro Max',
  'apple', 'new-phones', NULL, 'جديد',
  'أقوى آيفون من أبل — هيكل تيتانيوم وكاميرا احترافية وأداء A17 Pro. جديد بعلبته. السعر وتأكيد التوفر على واتساب.', ARRAY['شاشة 6.7 بوصة', 'ذاكرة 256GB', 'كاميرا 48MP', 'شريحة A17 Pro'], 'الأكثر طلباً', TRUE,
  'iphone', 'linear-gradient(150deg,#2b2b2b 0%,#0b0b0b 55%,#1a1a1a 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'iphone-15', 'iPhone 15',
  'apple', 'new-phones', NULL, 'جديد',
  'آيفون 15 الجديد — تصميم أنيق وكاميرا 48MP ومنفذ USB-C. جديد بعلبته. السعر وتأكيد التوفر على واتساب.', ARRAY['شاشة 6.1 بوصة', 'ذاكرة 128GB', 'كاميرا 48MP', 'منفذ USB-C'], NULL, TRUE,
  'iphone', 'linear-gradient(150deg,#3a3f4a 0%,#14161c 55%,#232833 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'samsung-s24-ultra', 'Samsung Galaxy S24 Ultra',
  'samsung', 'new-phones', NULL, 'جديد',
  'وحش سامسونج — كاميرا 200MP وقلم S Pen وأداء فائق. جديد بعلبته. السعر وتأكيد التوفر على واتساب.', ARRAY['شاشة 6.8 بوصة', 'ذاكرة 256GB', 'كاميرا 200MP', 'قلم S Pen'], 'الأكثر طلباً', TRUE,
  'android', 'linear-gradient(150deg,#4a3f6b 0%,#1b1730 55%,#2c2447 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'samsung-a55', 'Samsung Galaxy A55',
  'samsung', 'new-phones', NULL, 'جديد',
  'اختيار ذكي من الفئة المتوسطة — شاشة ممتازة وبطارية تدوم اليوم كله. جديد بعلبته. السعر وتأكيد التوفر على واتساب.', ARRAY['شاشة 6.6 بوصة', 'ذاكرة 128GB', 'كاميرا 50MP', 'بطارية 5000mAh'], NULL, FALSE,
  'android', 'linear-gradient(150deg,#1d5c8a 0%,#0d2f47 55%,#144a6b 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'xiaomi-redmi-note-13-pro', 'Xiaomi Redmi Note 13 Pro',
  'xiaomi', 'new-phones', NULL, 'جديد',
  'قيمة ممتازة مقابل السعر — شاشة AMOLED وكاميرا 200MP وشحن سريع. جديد بعلبته. السعر وتأكيد التوفر على واتساب.', ARRAY['شاشة 6.67 بوصة AMOLED', 'ذاكرة 256GB', 'كاميرا 200MP', 'شحن سريع 67W'], NULL, TRUE,
  'android', 'linear-gradient(150deg,#8a5a1d 0%,#3d2708 55%,#6b4514 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'oppo-reno-11', 'Oppo Reno 11',
  'oppo', 'new-phones', NULL, 'جديد',
  'أوبو رينو 11 — تصميم أنيق وكاميرا بورتريه مميزة وشحن سريع. جديد بعلبته. السعر وتأكيد التوفر على واتساب.', ARRAY['شاشة 6.7 بوصة', 'ذاكرة 256GB', 'كاميرا بورتريه 32MP', 'شحن سريع 67W'], NULL, FALSE,
  'android', 'linear-gradient(150deg,#2f7d5b 0%,#0e3a28 55%,#1c5c40 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'realme-11-pro-plus', 'Realme 11 Pro+',
  'realme', 'new-phones', NULL, 'جديد',
  'ريلمي 11 برو بلس — شاشة منحنية وشحن 100W وكاميرا 200MP. جديد بعلبته. السعر وتأكيد التوفر على واتساب.', ARRAY['شاشة 6.7 بوصة منحنية', 'ذاكرة 256GB', 'كاميرا 200MP', 'شحن سريع 100W'], NULL, FALSE,
  'android', 'linear-gradient(150deg,#c9a227 0%,#5c4a08 55%,#8a6d1a 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'vivo-v30', 'Vivo V30',
  'vivo', 'new-phones', NULL, 'جديد',
  'فيفو V30 — تصميم نحيف وأداء سلس وكاميرات قوية. جديد بعلبته. السعر وتأكيد التوفر على واتساب.', ARRAY['شاشة 6.78 بوصة AMOLED', 'ذاكرة 256GB', 'كاميرا 50MP', 'بطارية 5000mAh'], NULL, FALSE,
  'android', 'linear-gradient(150deg,#5b2f7d 0%,#241038 55%,#3d1e5c 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'iphone-13-used', 'iPhone 13 — مستعمل',
  'apple', 'used-phones', NULL, 'مستعمل — ممتاز',
  'آيفون 13 مستعمل بحالة ممتازة — مفحوص بالكامل قبل العرض، بطارية وشاشة سليمة. السعر وتأكيد التوفر على واتساب.', ARRAY['شاشة 6.1 بوصة', 'ذاكرة 128GB', 'كاميرا مزدوجة 12MP', 'مفحوص بالكامل'], 'مفحوص', TRUE,
  'iphone', 'linear-gradient(150deg,#4a4a4a 0%,#141414 55%,#2a2a2a 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'iphone-12-used', 'iPhone 12 — مستعمل',
  'apple', 'used-phones', NULL, 'مستعمل — جيد جداً',
  'آيفون 12 مستعمل بحالة جيدة جداً — مفحوص بالكامل قبل العرض. السعر وتأكيد التوفر على واتساب.', ARRAY['شاشة 6.1 بوصة', 'ذاكرة 64GB', 'كاميرا مزدوجة 12MP', 'مفحوص بالكامل'], 'مفحوص', FALSE,
  'iphone', 'linear-gradient(150deg,#5a5a6b 0%,#1a1a26 55%,#33334a 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'samsung-s22-used', 'Samsung Galaxy S22 — مستعمل',
  'samsung', 'used-phones', NULL, 'مستعمل — ممتاز',
  'جالاكسي S22 مستعمل بحالة ممتازة — مفحوص بالكامل قبل العرض. السعر وتأكيد التوفر على واتساب.', ARRAY['شاشة 6.1 بوصة', 'ذاكرة 128GB', 'كاميرا 50MP', 'مفحوص بالكامل'], 'مفحوص', FALSE,
  'android', 'linear-gradient(150deg,#3a5a7d 0%,#12283d 55%,#234a6b 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'xiaomi-redmi-note-12-used', 'Xiaomi Redmi Note 12 — مستعمل',
  'xiaomi', 'used-phones', NULL, 'مستعمل — جيد جداً',
  'ريدمي نوت 12 مستعمل بحالة جيدة جداً — مفحوص بالكامل قبل العرض. السعر وتأكيد التوفر على واتساب.', ARRAY['شاشة 6.67 بوصة AMOLED', 'ذاكرة 128GB', 'كاميرا 50MP', 'مفحوص بالكامل'], 'مفحوص', FALSE,
  'android', 'linear-gradient(150deg,#6b7d1d 0%,#2b3308 55%,#4a5c14 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'leather-case-iphone', 'جراب جلد فاخر للآيفون',
  'general', 'accessories', 'cases', 'جديد',
  'جراب جلد فاخر بملمس راقٍ وحماية قوية. اسأل عن الموديل المتاح والسعر على واتساب.', ARRAY['جلد طبيعي', 'حماية من الصدمات', 'متاح لموديلات آيفون'], NULL, FALSE,
  'case', 'linear-gradient(150deg,#8a5a3b 0%,#3d2708 55%,#6b4514 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'clear-case', 'جراب سيليكون شفاف',
  'general', 'accessories', 'cases', 'جديد',
  'جراب سيليكون شفاف خفيف وعملي — يحمي من غير ما يخفي شكل الموبايل. السعر على واتساب.', ARRAY['سيليكون مرن', 'شفاف يبرز لون الموبايل', 'حواف مرتفعة لحماية الكاميرا'], NULL, FALSE,
  'case', 'linear-gradient(150deg,#9db8c9 0%,#3d5a6b 55%,#6b8a9d 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'armor-case', 'جراب حماية عسكري (Armor)',
  'general', 'accessories', 'cases', 'جديد',
  'جراب Armor بحماية عسكرية — للي موبايله بيقع كتير. السعر على واتساب.', ARRAY['حماية عسكرية من السقوط', 'زوايا ممتصة للصدمات', 'خامة متينة'], NULL, FALSE,
  'case', 'linear-gradient(150deg,#4a4a4a 0%,#0b0b0b 55%,#2a2a2a 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'ceramic-screen', 'شاشة حماية سيراميك',
  'general', 'accessories', 'screen-protectors', 'جديد',
  'شاشة حماية سيراميك قوية — والتركيب عندنا في المتجر مجاناً. السعر على واتساب.', ARRAY['مقاومة للكسر', 'تغطية كاملة للشاشة', 'تركيب مجاني في المتجر'], NULL, TRUE,
  'screen', 'linear-gradient(150deg,#2f7d8a 0%,#0e2f38 55%,#1c5c6b 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'glass-9h-screen', 'شاشة حماية زجاج 9H',
  'general', 'accessories', 'screen-protectors', 'جديد',
  'شاشة حماية زجاج 9H بصلابة عالية ووضوح كامل — تركيب مجاني في المتجر. السعر على واتساب.', ARRAY['صلابة 9H', 'وضوح كامل', 'تركيب مجاني في المتجر'], NULL, FALSE,
  'screen', 'linear-gradient(150deg,#7d8a9d 0%,#2f3847 55%,#5c6b7d 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'fast-charger-25w', 'شاحن سريع 25W + كابل',
  'general', 'accessories', 'chargers', 'جديد',
  'شاحن سريع أصلي الأداء مع كابل Type-C — شحن آمن وسريع. السعر على واتساب.', ARRAY['شحن سريع 25W', 'كابل Type-C مرفق', 'حماية من الحرارة'], NULL, FALSE,
  'charger', 'linear-gradient(150deg,#c9a227 0%,#5c4a08 55%,#8a6d1a 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'braided-cable', 'كابل Type-C مضفّر',
  'general', 'accessories', 'chargers', 'جديد',
  'كابل Type-C مضفّر يعيش أطول من الكابل العادي. السعر على واتساب.', ARRAY['مضفّر ضد القطع', 'طول 1 متر', 'شحن ونقل بيانات'], NULL, FALSE,
  'charger', 'linear-gradient(150deg,#5b2f7d 0%,#241038 55%,#3d1e5c 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'powerbank-20000', 'باور بانك 20000mAh',
  'general', 'accessories', 'chargers', 'جديد',
  'باور بانك 20000mAh — يشحن موبايلك أكتر من مرة في اليوم. السعر على واتساب.', ARRAY['سعة 20000mAh', 'منفذان USB', 'شحن سريع'], NULL, FALSE,
  'powerbank', 'linear-gradient(150deg,#1d5c8a 0%,#0d2f47 55%,#144a6b 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'bluetooth-earbuds', 'سماعات بلوتوث لاسلكية',
  'general', 'accessories', 'headphones', 'جديد',
  'سماعات بلوتوث لاسلكية بصوت واضح وعلبة شحن. السعر على واتساب.', ARRAY['بلوتوث 5.3', 'علبة شحن', 'مايك للمكالمات'], NULL, TRUE,
  'headphones', 'linear-gradient(150deg,#2b2b2b 0%,#0b0b0b 55%,#3a3a3a 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'typec-earphones', 'سماعة سلكية Type-C',
  'general', 'accessories', 'headphones', 'جديد',
  'سماعة سلكية Type-C بصوت نقي ومايك للمكالمات. السعر على واتساب.', ARRAY['منفذ Type-C', 'صوت نقي', 'مايك مدمج'], NULL, FALSE,
  'headphones', 'linear-gradient(150deg,#8a1d2f 0%,#3d0812 55%,#6b1420 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'smartwatch-amoled', 'ساعة ذكية بشاشة AMOLED',
  'general', 'accessories', 'smartwatches', 'جديد',
  'ساعة ذكية بشاشة AMOLED — تتبع صحي ومكالمات بلوتوث. السعر على واتساب.', ARRAY['شاشة AMOLED', 'قياس نبض وأكسجين', 'مكالمات بلوتوث'], NULL, TRUE,
  'watch', 'linear-gradient(150deg,#2f7d5b 0%,#0e3a28 55%,#1c5c40 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;
INSERT INTO products (id, name, brand_id, category_id, accessory_sub, condition, description, specs, badge, is_featured, visual, gradient, price, old_price, stock_status, images) VALUES (
  'smartwatch-sport', 'ساعة ذكية رياضية',
  'general', 'accessories', 'smartwatches', 'جديد',
  'ساعة ذكية رياضية مقاومة للماء — رفيقك في التمرين. السعر على واتساب.', ARRAY['مقاومة للماء', 'أوضاع رياضية متعددة', 'بطارية تدوم أيام'], NULL, FALSE,
  'watch', 'linear-gradient(150deg,#c96b27 0%,#5c2f08 55%,#8a4a1a 100%)', NULL, NULL, 'available', ARRAY[]::text[]
) ON CONFLICT (id) DO NOTHING;

