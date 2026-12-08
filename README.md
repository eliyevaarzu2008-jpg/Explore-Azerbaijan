# Explore Azerbaijan

Azərbaycan üzrə üçdilli səyahət bələdçisi. Saytda 9 bölgə, bölgə xəritələri, Azərbaycan mətbəxi, sevimlilər və AZN ilə təxmini xərc göstərən səyahət planlayıcısı var.

## Yerli mühit

Node.js **24.x** və **pnpm 11.25.0** tələb olunur. Əmrləri `package.json` və `pnpm-lock.yaml` olan layihə qovluğundan icra edin.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Sayt [localhost:3000](http://localhost:3000) ünvanında açılır. Production yoxlaması üçün aşağıdakı əmrləri işlədin.

```sh
pnpm lint
pnpm build
pnpm start
```

## Quruluş

- `src/app` — Next.js App Router səhifələri, metadata, sitemap və robots qaydaları.
- `src/components` — əsas səhifə, bölgələr, xəritə, mətbəx, sevimlilər və planlayıcı.
- `src/lib/destinations.ts` — bölgə, məkan və mənbə məlumatları.
- `src/lib/saved-items.ts` — brauzer yaddaşı üçün ortaq əməliyyatlar.

Ana səhifənin dil ünvanları `/`, `/en` və `/ru`-dur. Digər bölmələr `/az`, `/en` və ya `/ru` prefiksindən istifadə edir. Sevimlilər və səyahət planı həmin brauzerdə saxlanır. Şəkillərin bir hissəsi xarici foto mənbələrindən gəlir, bölgə xəritələri isə OpenStreetMap vasitəsilə göstərilir. Mənbələr bölgə və yemək səhifələrində qeyd olunub.

## GitHub və Vercel

1. GitHub repozitoriyasının kökü kimi bu daxili layihə qovluğunu seçin. `pnpm-lock.yaml`, `pnpm-workspace.yaml` və `vercel.json` fayllarını mənbə kodu ilə birlikdə saxlayın.
2. Repozitoriyanı Vercel-ə qoşduqda **Next.js** presetini və **Node.js 24.x** seçin. `vercel.json` quraşdırma və build üçün layihədəki pnpm versiyasını çağırır.
3. Production domeni məlumdursa, Vercel-in Production mühitində `SITE_URL` dəyişənini tam HTTPS ünvanına təyin edin. Dəyişən boşdursa, tətbiq Vercel-in verdiyi production hostundan istifadə edir. Origin məlum olduqda canonical ünvanlar, dil alternativləri və sitemap həmin origin əsasında hazırlanır. Preview mühitində `robots.txt` indeksləməni bağlayır.
4. Təsdiqlənmiş yayımda production ünvanını, `/robots.txt`, `/sitemap.xml`, digər dil ünvanlarını və bir bölgə xəritəsini yoxlayın.

[Vercel build parametrləri](https://vercel.com/docs/builds/configure-a-build)
