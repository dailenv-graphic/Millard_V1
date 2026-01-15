
// remember to use module.exports instead of tailwind.config in production
tailwind.config = 
   {
      // Note: config only includes the used styles & variables of your selection
      content: ["./src/**/*.{html,vue,svelte,js,ts,jsx,tsx}"],
      theme: {
        extend: {
          fontFamily: {
            'astheticacom-semantic-heading-2-upper-font-family': "Poppins-Regular, sans-serif",
'font-family-font-2': "Poppins-Regular, sans-serif",
'font-family-font-1': "Cormorant-Medium, sans-serif",
'font-family-body': "RedHatDisplay-Bold, sans-serif",
          },
          fontSize: {
            'astheticacom-semantic-heading-2-upper-font-size': "20px",
'font-size-20': "20px",
'font-size-34': "34px",
          },
          fontWeight: {
            'astheticacom-semantic-heading-2-upper-font-weight': "400",
'font-weight-400': "400",
'font-weight-500': "500",
          },
          lineHeight: {
            'astheticacom-semantic-heading-2-upper-line-height': "24px",
'line-height-27': "27px",
'line-height-24': "24px", 
          },
          letterSpacing: {
            'letter-spacing-2': "2px",
'letter-spacing-064': "0.64px",
'letter-spacing-272': "2.72px", 
          },
          borderRadius: {
              
          },
          colors: {
            
            'blue-800': '#1f2235',
'blue-teal-100': '#1fa6ac',
'neutral-white': '#ffffff',
'neutral-20': '#dfe0e7',
'neutral-10': '#f8f8f8',
'neutral-50': '#dfe0e7',
'blue-300': '#3e6294',
'neutral-grey-20': '#e5e6ea',
'neutral-grey-60': '#90979f',
'neutral-grey-100': '#1c1e21',
          },
          spacing: {
              
          },
          width: {
             
          },
          minWidth: {
             
          },
          maxWidth: {
             
          },
          height: {
             
          },
          minHeight: {
             
          },
          maxHeight: {
             
          }
        }
      }
    }

          