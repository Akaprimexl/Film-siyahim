# Film siyahım - Komponentlər və props

<img width="440" height="960" alt="download" src="https://github.com/user-attachments/assets/85cfccbe-1b37-47ca-822d-f4d0ed648c37" />


Expo və React Native ilə telefonda işləyən film siyahısı. Dərs 8-in komponent və props tapşırıqlarını yerinə yetirir.

## Funksiyalar

- Film adı əlavə etmək, boş və təkrar adları rədd etmək.
- Filmi silmək üçün sətrə `onDelete` callback props-u ötürmək.
- Filmi baxılmış kimi işarələmək və statusu geri dəyişmək.
- Başlıqda baxılan və ümumi film sayını göstərmək. Başlanğıc nümunəsində 2 / 5 göstərilir.
- Bütün, izlənəcək və baxılmış filmlər arasında filtrasiya etmək.
- Ekranı `AppHeader`, `MovieForm`, `MovieRow`, `AppButton` və digər kiçik komponentlərə bölmək.
- `AppButton` komponentinin rəngi könüllü `color` props-u ilə dəyişir.
- TypeScript props və `@/` alias ilə komponent import etmək.
- Formanın öz input state-i var; filmlərin ortaq state-i ekranda saxlanır.

## İşə salmaq

Layihə qovluğunda terminal aç:

```bash
npm install
npx expo start
```

Telefonda Expo Go-nu açıb terminaldakı QR kodu skan et. Kompüter və telefon eyni Wi-Fi şəbəkəsində olsun.

## Kod quruluşu

```text
app/                 Expo Router ekranları
src/components/      Başlıq, forma, film sətri, düymə və boş vəziyyət
src/screens/         Siyahı state-i və əlavə/sil/status funksiyaları
src/types/           Film və filtr tipləri
```

Film state-i ekranda saxlanır. `MovieForm` yeni film adını `onAdd` funksiyası ilə yuxarı ötürür, `MovieRow` isə silmə və status dəyişmə funksiyalarını props vasitəsilə alır. Hazırda məlumatlar tətbiq bağlananda yaddaşda qalmır.
"# Film-siyahim" 
