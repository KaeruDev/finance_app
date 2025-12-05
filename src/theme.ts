import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    typography: {
        fontFamily: 'Open Sans, sans-serif'
    },
    palette: {
        primary: {
            main: '#3A57F0',
            light: '#ECEEFE'
        },
        secondary: {
            main: '#FF3333', // Modifica el color secundario aquí
            light: '#FFEBEB'
        },
        success: {
            main: '#0FBC49'
        }
    },
    components: {
        MuiTab: {
            styleOverrides: {
                root: {
                    fontSize: 18,
                    '&.Mui-focusVisible': {
                        color: '#black', // Cambia el color del texto del tab en focus
                    },
                    '&.Mui-selected': {
                        color: 'black', // Cambia el color del texto del tab seleccionado
                        fontWeight: 600
                    }
                }
            }
        },
        MuiListItemButton: {
            styleOverrides: {
                root: {
                    '&.Mui-disabled': {
                        opacity: 1
                    }
                }
            }
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    height: '43px',
                    fontSize: 16,
                    textTransform: 'none',
                    padding: '12px 24px',
                    '&:hover': {
                        backgroundColor: '#344ED8', // Cambia el color de fondo al hacer hover
                    },
                    '&:focus': {
                        outline: '#899AF6', // Cambia el estilo del enfoque
                    },
                    '&.Mui-disabled': { // Aquí puedes modificar el estilo del botón desactivado
                        backgroundColor: '#ECEEFE', // Reemplaza este valor con el color deseado
                        color: '#344ED8', // Reemplaza este valor con el color deseado
                        fontWeight: 600,
                        cursor: 'not-allowed'
                    }
                }
            }
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                            borderRadius: '8px',
                            borderColor: '#080808',
                            borderWidth: '2px',
                            backgroundColor: '#FFFFF'
                        },
                        '& input[name^="validationCode"] + fieldset': {
                            borderRadius: '8px',
                            borderColor: '#DCDCDE',
                            borderWidth: '2px',
                            backgroundColor: '#FFFFF',
                            textAlign: 'center',
                        },
                        '&.Mui-focused fieldset': {
                            borderColor: '#3A57F0 !important'
                        }
                    }
                }
            }
        },
        MuiInputLabel: {
            styleOverrides: {
                root: {
                    color: '#080808', // Cambia el color del Label en estado normal
                    fontWeight: '400'
                }
            }
        },
        MuiAlert: {
            styleOverrides: {
                root: {
                    color: '#000000', // Cambia el color del texto de las alertas
                },
                message: {
                    padding: 0
                },
                standardSuccess: {
                    backgroundColor: '#EFFEF2'
                },
                standardInfo: {
                    backgroundColor: '#ECEEFE'
                },
                standardError: {
                    backgroundColor: '#FFEBEB'
                },
                standardWarning: {
                    backgroundColor: '#FFF5DD'
                }
            }
        },
        MuiFormHelperText: {
            styleOverrides: {
                root: {
                    fontSize: '14px', // Ajusta el tamaño de fuente del helper text según tus necesidades
                }
            }
        }
    }
});

export default theme;
