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

## GitHub və Netlify

1. Layihə qovluğunu GitHub repozitoriyasının kökü kimi istifadə edin. Mənbə kodu ilə birlikdə `pnpm-lock.yaml`, `pnpm-workspace.yaml` və `netlify.toml` fayllarını saxlayın.
2. Netlify-ın Free planında GitHub repozitoriyasını import edin və production budağını seçin. `netlify.toml` Node.js 24, `pnpm build` və `.next` çıxışını təyin edir. Netlify Next.js üçün OpenNext adapterini avtomatik tətbiq edir.
3. Canonical ünvanlar və sitemap üçün Netlify saytın əsas ünvanını `URL` dəyişəni ilə təmin edir. Fərqli bir əsas ünvan lazım olduqda Netlify build mühitində `SITE_URL` təyin edin. Önizləmə mühitlərində indeksləmə söndürülür.
4. Yayımdan sonra üç dilin ana səhifəsini, `/robots.txt`, `/sitemap.xml` və bir bölgə xəritəsini yoxlayın.

[Netlify-də Next.js](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/)
