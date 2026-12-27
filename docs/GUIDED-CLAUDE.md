# Claude Code görevi — Öğrenme verisi ve yanıt denetimi

mnasuharas/Docutis deposunda guided.html içeren güncel main sürümünden qa/guided-evidence dalını aç. Sadece tests/guided-evidence.test.js ve docs/qa/guided-evidence.md dosyalarına yaz. Üretim dosyalarını, görselleri ve klinik onayları değiştirme. Mobil denetim başka bir ajanda.

1. On pilot vakayı gerçek case-index ve case-chunks kayıtlarıyla EN/TR/DE için karşılaştır. Tek doğru seçenek, eş anlamlı seçeneklerin çakışması, tanı ve ayırıcı tanı açıklamalarının eşleşmesi, öğretici notların dile uygunluğu ve kaynak doğrulama düzeyi için bağımsız kontroller ekle.
2. Her paternin doğru görüntüye bağlı olduğundan emin ol. Klinik fotoğraftan dermatoskopik bulgu türetme. Belgelenmemiş yapının yok sayılmadığını, karantina ve eksik kanıt durumunda değerlendirme yapılmadığını doğrula. Doğrulanmamış bölge işaretlerinin puanlanmasını engelleyen sınırları test et. Yeni konum veya klinik bulgu uydurma.
3. Yalnızca belgelenmiş pozitif yapıların yanıt istatistiğine girdiğini incele. Yanıtsız, emin değilim ve görmedim seçeneklerini ayrı değerlendir. Çözüm görüldükten sonra aynı lezyonun Focus ve diğer modüllerde ilk kör deneme olarak sayılmadığını kontrol et. Depolama engeli, bozuk veri, tekrar, dil değişimi ve yinelenen lezyon kayıtlarını dene.
4. Sonuçları vaka kodları ve yeniden üretim adımlarıyla raporla. Klinik karar gerektiren konuları hekim incelemesine ayır. Yeni bağımlılık ekleme. CI=true node --test tests/*.test.js çalıştır ve sonuçları bildir. Tek PR aç, birleştirme.
